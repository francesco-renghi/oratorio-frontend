import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const PerDiQuaPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{sky.50}',
      100: '{sky.100}',
      200: '{sky.200}',
      300: '{sky.300}',
      400: '{sky.400}',
      500: '#009FE3',
      600: '#0088C2',
      700: '#006B99',
      800: '#00547A',
      900: '#003D59',
      950: '#00273A',
    },
  },
});

export default PerDiQuaPreset;
