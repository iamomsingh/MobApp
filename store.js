// store.js
// Robust zustand import to handle CJS/ESM shapes and give clear error if broken.
import _zustand from 'zustand';

const create = _zustand?.default ?? _zustand;

if (typeof create !== 'function') {
  console.error('zustand import shape unexpected:', _zustand);
  throw new Error(
    'Zustand import failed — create is not a function. Check your zustand install/version.',
  );
}

const useStore = create((set, get) => ({
  form: {
    date: null,
    recipe: '',
    batchCode: '',
    kneader: '33L',
    totalOrder: '',
    numberOfBatches: '',
    shift: '',
    operatorName: '',
  },

  // set single field
  setFormField: (field, value) =>
    set(state => ({ form: { ...state.form, [field]: value } })),

  // set full form object
  setForm: payload => set(() => ({ form: { ...payload } })),

  // get form snapshot (not needed usually; for external debug)
  getForm: () => get().form,

  resetForm: () =>
    set({
      form: {
        date: null,
        recipe: '',
        batchCode: '',
        kneader: '33L',
        totalOrder: '',
        numberOfBatches: '',
        shift: '',
        operatorName: '',
      },
    }),

  lowerData: {
    W: [
      { id: 'w1', RM: 'RM1', STD: 100, ACT: 98 },
      { id: 'w2', RM: 'RM2', STD: 120, ACT: 119 },
      { id: 'w3', RM: 'RM3', STD: 50, ACT: 48 },
    ],
    K: [
      { id: 'k1', S: 'S1', STD: 20, ACT: 20 },
      { id: 'k2', S: 'S2', STD: 30, ACT: 29 },
      { id: 'k3', S: 'S3', STD: 40, ACT: 41 },
    ],
    M: [
      { id: 'm1', Time: '08:00 - 09:00', Sheet: 'Sheet A' },
      { id: 'm2', Time: '09:00 - 10:00', Sheet: 'Sheet B' },
    ],
    P: [
      { id: 'p1', Piece: 100, Bins: 2, DumpWt: 5.5, Hardness: 70 },
      { id: 'p2', Piece: 150, Bins: 3, DumpWt: 7.2, Hardness: 68 },
    ],
  },

  // optional setter to replace lowerData (simulate backend fetch)
  setLowerData: payload => set({ lowerData: payload }),
}));

export default useStore;
