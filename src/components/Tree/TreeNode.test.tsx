import { render } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';

import { LIGHT_THEME } from '#src/components/themes';

import { TreeNode } from './TreeNode';

describe('TreeNode', () => {
  it('applies chevronButtonPropsConfig to the chevron button', () => {
    const chevronButtonPropsConfig = jest.fn(() => ({ 'data-test-id': 'tree-node-chevron' }));
    const { container } = render(
      <ThemeProvider theme={LIGHT_THEME}>
        <TreeNode hasChildren chevronButtonPropsConfig={chevronButtonPropsConfig} />
      </ThemeProvider>,
    );

    expect(container.querySelector('[data-test-id="tree-node-chevron"]')).toBeInTheDocument();
    expect(chevronButtonPropsConfig).toHaveBeenCalledWith(
      expect.objectContaining({
        dimension: 'lBig',
        highlightFocus: false,
      }),
    );
  });
});
