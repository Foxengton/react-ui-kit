import { ButtonProps } from '../button';

import { IconButton, IconButtonProps } from './icon-button';

// 4. Готовые пресеты иконок для кнопок
export type PresetIconProps = Omit<IconButtonProps, 'icon'>;

export const AddIconButton = (props: PresetIconProps) => {
  return <IconButton as="button" icon="PlusIcon" {...(props as ButtonProps)} />;
};

export const EditIconButton = (props: PresetIconProps) => {
  return <IconButton as="button" icon="PencilSquareIcon" {...(props as ButtonProps)} />;
};

export const RemoveIconButton = (props: PresetIconProps) => {
  return <IconButton as="button" variant="danger" icon="TrashIcon" {...(props as ButtonProps)} />;
};
