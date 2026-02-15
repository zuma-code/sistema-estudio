'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Check, X, ArrowRight, RotateCcw } from 'lucide-react';

interface Pregunta {
  id: string;
  enunciado: string;
  opciones: { id: string; texto: string }[];
  respuesta_correcta: string;
  explicacion?: string;
}

interface TestEngineProps {
  testId: string;
  temaId: string;
  preguntas: Pregunta[];
}

export function TestEngine({ testId, temaId, preguntas }: TestEngineProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (opcionId: string) => {
    if (showResult) return;
    setRespuestas({ ...respuestas, [currentStep]: opcionId });
    setShowResult(true);
  };

  const handleNext = async () => {
    if (currentStep < preguntas.length - 1) {
      setCurrentStep(currentStep + 1);
      setShowResult(false);
    } else {
      setIsFinished(true);
      await saveProgress();
    }
  };

  const saveProgress = async () => {
    const aciertos = preguntas.filter((p, i) => respuestas[i] === p.respuesta_correcta).length;
    const puntuacion = (aciertos / preguntas.length) * 100;

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('progreso_usuario')
        .upsert({
          user_id: user.id,
          tema_id: temaId,
          ultima_puntuacion: puntuacion,
          tests_completados: 1
        });
    }
  };

  const resetTest = () => {
    setCurrentStep(0);
    setRespuestas({});
    setShowResult(false);
    setIsFinished(false);
  };

  if (isFinished) {
    const aciertos = preguntas.filter((p, i) => respuestas[i] === p.respuesta_correcta).length;
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <h3 className="text-2xl font-bold text-primary mb-2">¡Test Completado!</h3>
        <p className="text-gray-500 mb-6">Has acertado {aciertos} de {preguntas.length} preguntas.</p>
        <div className="text-5xl font-extrabold text-accent mb-8">
          {Math.round((aciertos / preguntas.length) * 100)}%
        </div>
        <button
          onClick={resetTest}
          className="flex items-center gap-2 mx-auto bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          <RotateCcw size={18} /> Reintentar Test
        </button>
      </div>
    );
  }

  const preguntaActual = preguntas[currentStep];
  const seleccionada = respuestas[currentStep];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-test p-4 text-white flex justify-between items-center">
        <h3 className="font-bold">Test Interactivo</h3>
        <span className="text-sm font-medium">Pregunta {currentStep + 1} de {preguntas.length}</span>
      </div>
      
      <div className="p-8">
        <p className="text-lg font-bold text-primary mb-8">{preguntaActual.enunciado}</p>
        
        <div className="space-y-3">
          {preguntaActual.opciones.map((opcion) => {
            let statusClasses = "border-gray-200 hover:border-accent hover:bg-accent/5";
            if (showResult) {
              if (opcion.id === preguntaActual.respuesta_correcta) {
                statusClasses = "border-green-500 bg-green-50 text-green-700";
              } else if (opcion.id === seleccionada) {
                statusClasses = "border-red-500 bg-red-50 text-red-700";
              } else {
                statusClasses = "border-gray-100 opacity-50";
              }
            }

            return (
              <button
                key={opcion.id}
                onClick={() => handleSelect(opcion.id)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ${statusClasses}`}
              >
                <span>{opcion.texto}</span>
                {showResult && opcion.id === preguntaActual.respuesta_correcta && <Check size={20} />}
                {showResult && opcion.id === seleccionada && opcion.id !== preguntaActual.respuesta_correcta && <X size={20} />}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100 animate-in fade-in slide-in-from-bottom-2">
            <p className="text-sm text-gray-700 italic">
              <strong>Explicación:</strong> {preguntaActual.explicacion || "Respuesta correcta basada en la normativa vigente."}
            </p>
            <button
              onClick={handleNext}
              className="mt-6 flex items-center gap-2 ml-auto bg-accent text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Siguiente <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
