// Shared component types.
import type { ComponentProps } from 'react';
import type { Feather } from '@expo/vector-icons';

// Any valid Feather icon name (type-checked, so typos fail at compile time).
export type FeatherName = ComponentProps<typeof Feather>['name'];
