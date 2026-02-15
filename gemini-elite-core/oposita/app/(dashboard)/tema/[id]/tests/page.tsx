import { TestEngine } from '@/components/TestEngine';

const mockPreguntas = [
  {
    id: 'p1',
    enunciado: '¿Cuál de los siguientes componentes NO forma parte de la deuda tributaria según la LGT?',
    opciones: [
      { id: 'a', texto: 'La cuota íntegra o, en su caso, la cuota líquida.' },
      { id: 'b', texto: 'Los recargos legalmente establecidos sobre las cuotas.' },
      { id: 'c', texto: 'Las sanciones pecuniarias que puedan imponerse.' },
      { id: 'd', texto: 'Los intereses de demora.' }
    ],
    respuesta_correcta: 'c',
    explicacion: 'El artículo 58.3 de la LGT establece explícitamente que las sanciones tributarias no forman parte de la deuda tributaria.'
  },
  {
    id: 'p2',
    enunciado: '¿Qué tipo de recargo se aplica por la presentación extemporánea de declaraciones sin requerimiento previo?',
    opciones: [
      { id: 'a', texto: 'Recargo ejecutivo.' },
      { id: 'b', texto: 'Recargo por declaración extemporánea.' },
      { id: 'c', texto: 'Interés de demora exclusivamente.' },
      { id: 'd', texto: 'Recargo de apremio ordinario.' }
    ],
    respuesta_correcta: 'b',
    explicacion: 'Se trata de los recargos del artículo 27 de la LGT por ingresos fuera de plazo sin requerimiento previo de la Administración.'
  }
];

export default function TestsPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
      <TestEngine testId="t1" temaId={params.id} preguntas={mockPreguntas} />
    </div>
  );
}
