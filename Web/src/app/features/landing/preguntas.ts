import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucidePlus } from '@lucide/angular';
@Component({
  selector: 'app-preguntas-landing',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus],
  templateUrl: './preguntas.html',
})
export class PreguntasLanding {
  protected readonly preguntas = [
    {
      pregunta: '¿Tengo que darles mi clave del SRI o de mi correo?',
      respuesta:
        'No. Reenvías tus facturas a tu buzón de Nudo y cada una se verifica con el servicio público del SRI, que no pide tu clave.',
    },
    {
      pregunta: '¿Cuánto cuesta?',
      respuesta:
        'Personal es gratis y no pide tarjeta. Profesional cuesta $12 al mes + IVA y Contadores $49 al mes + IVA: se pagan con tarjeta y tienen 14 días gratis antes del primer cobro.',
    },
    {
      pregunta: '¿Y si una factura no llega a mi correo?',
      respuesta:
        'Al cierre del mes subes el reporte de comprobantes del SRI: Nudo agrega las que faltan sin duplicar las demás.',
    },
    {
      pregunta: '¿Puedo emitir facturas?',
      respuesta:
        'Sí, con Profesional: subes tu firma electrónica y Nudo firma, envía al SRI y te muestra la autorización.',
    },
  ];
}
