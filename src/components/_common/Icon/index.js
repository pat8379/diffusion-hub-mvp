import { useTheme, Icon as IconDefault } from '@chakra-ui/react';

const Icon = ({name, ...rest}) => {
    const { icons: iconPaths } = useTheme();
    const iconFallback = iconPaths['question-outline'];

    const path =
      iconPaths[name] == null ? iconFallback.path : iconPaths[name].path;

    const viewBox =
      (iconPaths[name] == null
        ? iconFallback.viewBox
        : iconPaths[name].viewBox) || '0 0 24 24';

    return (
        <IconDefault
            viewBox={viewBox}
            focusable={false}
            {...rest}
        >
            {path}
        </IconDefault>
    )
}
export default Icon;