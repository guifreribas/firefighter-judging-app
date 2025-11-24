import React, { useState, useRef } from 'react';
import { Camera, Trash2, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react';

// --- Configuration & Mock Data ---

const ZONES = [
  { id: 'zona1', name: 'Zona 1: Rescat' },
  { id: 'zona2', name: 'Zona 2: Màniga' },
  { id: 'zona3', name: 'Zona 3: Físic' },
  { id: 'zona4', name: 'Zona 4: Teòric' },
];

const GROUPS = [
  { id: 'bcn', name: 'Bombers BCN' },
  { id: 'lleida', name: 'Grup Lleida' },
  { id: 'equip3', name: 'Equip 3' },
];

const ZONES_CONFIG = {
  zona1: [
    { id: 'z1_c1', type: 'boolean', label: 'Seguretat de l\'equip', description: 'Tots els membres porten l\'EPI correctament.' },
    { id: 'z1_c2', type: 'rating', label: 'Velocitat d\'execució', max: 10 },
    { id: 'z1_c3', type: 'text', label: 'Observacions generals' },
  ],
  zona2: [
    { id: 'z2_c1', type: 'select', label: 'Pressió de l\'aigua', options: ['Baixa', 'Correcta', 'Excessiva'] },
    { id: 'z2_c2', type: 'boolean', label: 'Connexió ràpida', description: 'S\'ha connectat la mànega en menys de 30s.' },
    { id: 'z2_c3', type: 'rating', label: 'Tècnica de llançament', max: 5 },
  ],
  zona3: [
    { id: 'z3_c1', type: 'rating', label: 'Resistència física', max: 10 },
    { id: 'z3_c2', type: 'boolean', label: 'Superació d\'obstacles', description: 'Sense penalitzacions.' },
  ],
  zona4: [
    { id: 'z4_c1', type: 'text', label: 'Resposta a pregunta tàctica' },
    { id: 'z4_c2', type: 'select', label: 'Nivell de coneixement', options: ['Insuficient', 'Suficient', 'Excel·lent'] },
  ],
};

// --- Helper Components ---

const PhotoCapture = ({ onCapture, currentPhoto, onRemove }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onCapture(file);
    }
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <input
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      {currentPhoto ? (
        <div className="relative group">
          <img
            src={URL.createObjectURL(currentPhoto)}
            alt="Evidence"
            className="w-16 h-16 object-cover rounded-md border border-slate-300"
          />
          <button
            onClick={onRemove}
            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600 transition-colors"
            type="button"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-3 py-2 bg-slate-100 text-slate-700 rounded-md border border-slate-300 hover:bg-slate-200 transition-colors"
        >
          <Camera size={18} />
          <span className="text-sm font-medium">Foto</span>
        </button>
      )}
    </div>
  );
};

// --- Main Component ---

export default function JudgingApp() {
  const [zone, setZone] = useState('');
  const [group, setGroup] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [evaluations, setEvaluations] = useState({});
  const [errors, setErrors] = useState([]);

  const handleEvaluationChange = (criterionId, value) => {
    setEvaluations(prev => ({
      ...prev,
      [criterionId]: { ...prev[criterionId], value }
    }));
  };

  const handlePhotoCapture = (criterionId, file) => {
    setEvaluations(prev => ({
      ...prev,
      [criterionId]: { ...prev[criterionId], photoFile: file }
    }));
  };

  const handlePhotoRemove = (criterionId) => {
    setEvaluations(prev => {
      const newState = { ...prev };
      if (newState[criterionId]) {
        delete newState[criterionId].photoFile;
      }
      return newState;
    });
  };

  const handleSubmit = () => {
    const newErrors = [];
    if (!zone) newErrors.push('Has de seleccionar una Zona.');
    if (!group) newErrors.push('Has de seleccionar un Grup.');
    if (!date) newErrors.push('Has de seleccionar una Data.');

    if (newErrors.length > 0) {
      setErrors(newErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setErrors([]);

    const submissionData = {
      zone,
      group,
      date,
      evaluations
    };

    console.log('--- SUBMISSION DATA ---');
    console.log(submissionData);
    alert('Avaluació enviada correctament! (Mira la consola)');
  };

  const activeCriteria = zone ? ZONES_CONFIG[zone] : [];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 font-sans">
      {/* Header */}
      <header className="bg-slate-900 text-white p-4 sticky top-0 z-10 shadow-md">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <CheckCircle className="text-blue-400" />
          Jurat Bombers
        </h1>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">

        {/* Error Display */}
        {errors.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md animate-pulse">
            <div className="flex items-center gap-2 text-red-700 font-bold mb-2">
              <AlertCircle size={20} />
              <span>Errors:</span>
            </div>
            <ul className="list-disc list-inside text-red-600 text-sm">
              {errors.map((err, idx) => <li key={idx}>{err}</li>)}
            </ul>
          </div>
        )}

        {/* Setup Section */}
        <section className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-lg font-semibold text-slate-800 border-b border-slate-100 pb-2">Configuració</h2>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Zona</label>
            <div className="relative">
              <select
                value={zone}
                onChange={(e) => {
                  setZone(e.target.value);
                  setEvaluations({}); // Reset evaluations on zone change
                }}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option value="">Selecciona una zona...</option>
                {ZONES.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Grup / Equip</label>
            <div className="relative">
              <select
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option value="">Selecciona un grup...</option>
                {GROUPS.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Data</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </section>

        {/* Dynamic Evaluation List */}
        {zone && (
          <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-lg font-semibold text-slate-800 px-1">Criteris d'Avaluació</h2>

            {activeCriteria.map((criterion) => (
              <div key={criterion.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-medium text-slate-900">{criterion.label}</h3>
                    {criterion.description && (
                      <p className="text-sm text-slate-500 mt-1">{criterion.description}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Input Types */}
                  {criterion.type === 'boolean' && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEvaluationChange(criterion.id, true)}
                        className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                          evaluations[criterion.id]?.value === true
                            ? 'bg-green-100 text-green-700 border-2 border-green-500'
                            : 'bg-slate-100 text-slate-600 border border-transparent hover:bg-slate-200'
                        }`}
                      >
                        Pass / Sí
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEvaluationChange(criterion.id, false)}
                        className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                          evaluations[criterion.id]?.value === false
                            ? 'bg-red-100 text-red-700 border-2 border-red-500'
                            : 'bg-slate-100 text-slate-600 border border-transparent hover:bg-slate-200'
                        }`}
                      >
                        Fail / No
                      </button>
                    </div>
                  )}

                  {criterion.type === 'rating' && (
                    <div className="flex flex-wrap gap-2">
                      {Array.from({ length: criterion.max }, (_, i) => i + 1).map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleEvaluationChange(criterion.id, val)}
                          className={`w-10 h-10 rounded-full font-medium transition-all ${
                            evaluations[criterion.id]?.value === val
                              ? 'bg-blue-600 text-white shadow-lg scale-110'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  )}

                  {criterion.type === 'text' && (
                    <textarea
                      rows={3}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                      placeholder="Escriu aquí..."
                      value={evaluations[criterion.id]?.value || ''}
                      onChange={(e) => handleEvaluationChange(criterion.id, e.target.value)}
                    />
                  )}

                  {criterion.type === 'select' && (
                    <div className="relative">
                      <select
                        className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg appearance-none focus:ring-2 focus:ring-blue-500 outline-none"
                        value={evaluations[criterion.id]?.value || ''}
                        onChange={(e) => handleEvaluationChange(criterion.id, e.target.value)}
                      >
                        <option value="">Selecciona...</option>
                        {criterion.options.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-3.5 text-slate-400 pointer-events-none" size={16} />
                    </div>
                  )}

                  {/* Photo Evidence */}
                  <div className="pt-2 border-t border-slate-100">
                    <PhotoCapture
                      currentPhoto={evaluations[criterion.id]?.photoFile}
                      onCapture={(file) => handlePhotoCapture(criterion.id, file)}
                      onRemove={() => handlePhotoRemove(criterion.id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      {/* Footer Actions */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all text-lg"
          >
            Enviar Avaluació
          </button>
        </div>
      </footer>
    </div>
  );
}
