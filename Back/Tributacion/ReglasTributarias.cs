using Back.Helpers;
namespace Back.Tributacion;

/// <summary>Tramo de una tabla progresiva: desde, impuesto sobre la fracción básica y porcentaje del excedente.</summary>
public readonly record struct TramoRenta(decimal Desde, decimal Base, decimal Porcentaje);

/// <summary>Parámetros de un ejercicio fiscal. Un valor provisional repite el último publicado mientras la entidad oficial no publica el del año.</summary>
public sealed record ReglasAnio(int Anio, string Version, decimal Canasta, bool CanastaProvisional, decimal Sbu, TramoRenta[] Renta, bool RentaProvisional)
{
    public bool Provisional => CanastaProvisional || RentaProvisional;
    public decimal ImpuestoGeneral(decimal baseImponible) { var t = Renta.Last(t => baseImponible >= t.Desde); return ReglasTributarias.Dinero(t.Base + (baseImponible - t.Desde) * t.Porcentaje); }
    /// <summary>Avisos para la preparación; mientras existan, no se registra una presentación con estos valores.</summary>
    public IEnumerable<string> Avisos()
    {
        if (CanastaProvisional) yield return $"La canasta familiar básica de enero de {Anio} aún no está cargada (INEC la publica en febrero). El tope de gastos personales usa la de {Anio - 1} y es provisional.";
        if (RentaProvisional) yield return $"La tabla del impuesto a la renta {Anio} aún no está cargada (SRI la publica en diciembre). El impuesto usa la tabla de {Anio - 1} y es provisional.";
    }
}

/// <summary>Reglas por ejercicio verificadas en las fuentes oficiales que constan en docs/preparacion-tributaria.md.</summary>
public static class ReglasTributarias
{
    // SRI, resolución NAC-DGERCGC25-00000043 (tabla IR 2026).
    private static readonly TramoRenta[] Renta2026 = [
        new(0, 0, 0), new(12208, 0, .05m), new(15549, 167, .10m), new(20188, 631, .12m), new(26700, 1412, .15m),
        new(35136, 2678, .20m), new(46575, 4965, .25m), new(62005, 8823, .30m), new(82679, 15025, .35m), new(109956, 24572, .37m)
    ];
    private static readonly Dictionary<int, ReglasAnio> PorAnio = new[] {
        // INEC canasta enero 2026; Ministerio del Trabajo SBU 2026.
        new ReglasAnio(2026, "EC-2026.1", 821.80m, false, 482m, Renta2026, false),
        // SBU 2027: Decreto Ejecutivo 538 (Ministerio del Trabajo, 23-11-2026). Canasta de enero 2027 (INEC) y tabla IR 2027 (SRI)
        // aún no publicadas al 30-11-2026: se repiten las de 2026 como provisionales. Al publicarse, cargarlas y subir la versión a EC-2027.1.
        new ReglasAnio(2027, "EC-2027.0", 821.80m, true, 500m, Renta2026, true),
    }.ToDictionary(r => r.Anio);

    public static IReadOnlyCollection<int> Anios => PorAnio.Keys;
    public static ReglasAnio Para(int anio) => PorAnio.TryGetValue(anio, out var r) ? r
        : throw new BusinessException($"Las reglas tributarias de {anio} no están cargadas. Ejercicios disponibles: {string.Join(", ", PorAnio.Keys.Order())}.");
    public static void Anio(int anio) => Para(anio);
    public static decimal Dinero(decimal v) => decimal.Round(v, 2, MidpointRounding.AwayFromZero);
    public static int Canastas(int cargas, bool especial) => especial ? 100 : cargas switch { <= 0 => 7, 1 => 9, 2 => 11, 3 => 14, 4 => 17, _ => 20 };
    public static decimal ImpuestoGeneral(int anio, decimal baseImponible) => Para(anio).ImpuestoGeneral(baseImponible);
    /// <summary>Tabla RIMPE emprendedor fijada en la Ley de Régimen Tributario Interno; no se indexa por año.</summary>
    public static decimal ImpuestoRimpe(decimal ingresos)
    {
        if (ingresos < 0 || ingresos > 300000) throw new BusinessException("Los ingresos están fuera de los rangos RIMPE soportados. Revisa el régimen antes de preparar la declaración.");
        if (ingresos <= 2500) return 0; if (ingresos <= 5000) return 5; if (ingresos <= 10000) return 15; if (ingresos <= 15000) return 35; if (ingresos <= 20000) return 60;
        var tramos = new TramoRenta[] { new(20000, 60, .01m), new(50000, 360, .0125m), new(75000, 672.50m, .015m), new(100000, 1047.50m, .0175m), new(200000, 2797.52m, .02m) };
        var t = tramos.Last(t => ingresos >= t.Desde); return Dinero(t.Base + (ingresos - t.Desde) * t.Porcentaje);
    }
}
