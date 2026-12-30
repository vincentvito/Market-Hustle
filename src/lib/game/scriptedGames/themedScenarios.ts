import { THEMED_SCENARIOS_PART_1, type ThemedScenarioDefinition } from './themedScenariosPart1'
import { THEMED_SCENARIOS_PART_2 } from './themedScenariosPart2'
import { THEMED_SCENARIOS_PART_3 } from './themedScenariosPart3'
import { THEMED_SCENARIOS_PART_4 } from './themedScenariosPart4'

export type { ThemedScenarioDefinition }

export const THEMED_SCENARIOS: ThemedScenarioDefinition[] = [
  ...THEMED_SCENARIOS_PART_1,
  ...THEMED_SCENARIOS_PART_2,
  ...THEMED_SCENARIOS_PART_3,
  ...THEMED_SCENARIOS_PART_4,
]
