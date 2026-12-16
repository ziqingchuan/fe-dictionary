import type { Term } from '@/types';
import { CANVAS_TERMS } from './a-canvas';
import { LAYOUT_TERMS } from './b-layout';
import { TYPOGRAPHY_TERMS } from './c-typography';
import { SPACING_TERMS } from './d-spacing';
import { COLOR_TERMS } from './e-color';
import { STROKE_TERMS } from './f-stroke';
import { COMPONENT_TERMS } from './g-components';
import { STATE_TERMS } from './h-states';
import { ICON_TERMS } from './i-icon';
import { MOTION_TERMS } from './j-motion';
import { PLATFORM_TERMS } from './k-platform';
import { HANDOFF_TERMS } from './l-handoff';
import { POSITIONING_TERMS } from './m-positioning';
import { DATAVIZ_TERMS } from './n-dataviz';
import { SHELL_TERMS } from './o-shell';

export const TERMS: Term[] = [
  ...CANVAS_TERMS,
  ...LAYOUT_TERMS,
  ...TYPOGRAPHY_TERMS,
  ...SPACING_TERMS,
  ...COLOR_TERMS,
  ...STROKE_TERMS,
  ...COMPONENT_TERMS,
  ...STATE_TERMS,
  ...ICON_TERMS,
  ...MOTION_TERMS,
  ...PLATFORM_TERMS,
  ...HANDOFF_TERMS,
  ...POSITIONING_TERMS,
  ...DATAVIZ_TERMS,
  ...SHELL_TERMS,
];