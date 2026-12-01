import { Icon, IconProps } from './icon';

// 4. Готовые пресеты иконок для кнопок
export type PresetIconProps = Omit<IconProps, 'icon'>;

export const AddIcon = (props: PresetIconProps) => {
  return <Icon icon="PlusIcon" {...props} />;
};

export const EditIcon = (props: PresetIconProps) => {
  return <Icon icon="PencilSquareIcon" {...props} />;
};

export const RemoveIcon = (props: PresetIconProps) => {
  return <Icon icon="TrashIcon" {...props} />;
};

export const SearchIcon = (props: PresetIconProps) => {
  return <Icon icon="MagnifyingGlassIcon" {...props} />;
};
