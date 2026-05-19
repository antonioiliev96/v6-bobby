export const theme = {
  extend: {
    colors: {
      // Brand Colors
      brand: {
        primary: 'var(--brand-primary)',
        secondary: 'var(--brand-secondary)',
      },

      // Text Colors
      text: {
        primary: 'var(--text-primary)',
        secondary: 'var(--text-secondary)',
        heading: 'var(--text-heading)',
        subtitle: 'var(--text-subtitle)',
      },

      // Background Colors
      bg: {
        white: 'var(--bg-white)',
        gray: 'var(--bg-gray)',
        'blue-light': 'var(--bg-blue-light)',
        selected: 'var(--bg-selected)',
        'selected-card': 'var(--bg-selected-card)',
        page: 'var(--bg-page)',
      },

      // Status Colors
      status: {
        warning: 'var(--status-warning)',
        info: 'var(--status-info)',
        success: 'var(--status-success)',
        purple: 'var(--status-purple)',
        error: 'var(--status-error)',
      },

      // Chip Colors
      chip: {
        danger: {
          bg: 'var(--chip-danger-bg)',
          text: 'var(--chip-danger-text)',
        },
        warning: {
          bg: 'var(--chip-warning-bg)',
          text: 'var(--chip-warning-text)',
        },
        primary: {
          bg: 'var(--chip-primary-bg)',
          text: 'var(--chip-primary-text)',
        },
        success: {
          bg: 'var(--chip-success-bg)',
          text: 'var(--chip-success-text)',
        },
        accent: {
          bg: 'var(--chip-accent-bg)',
          text: 'var(--chip-accent-text)',
        },
      },

      // Table Colors
      table: {
        header: {
          bg: 'var(--table-header-bg)',
          border: 'var(--table-header-border)',
        },
        sort: {
          icon: 'var(--table-sort-icon)',
        },
      },

      // Icon Colors
      icon: {
        gray: 'var(--icon-gray)',
        tabs: 'var(--icon-tabs)',
        consent: 'var(--icon-consent)',
      },

      // Border & Divider Colors
      border: 'var(--border-color)',
      divider: 'var(--divider-color)',

      // Active/Link States
      active: {
        link: {
          bg: 'var(--active-link-bg)',
          border: 'var(--active-link-border)',
        },
      },

      // Expansion
      expansion: {
        border: 'var(--expansion-border)',
      },
    },

    borderRadius: {
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
    },

    boxShadow: {
      sm: 'var(--shadow-sm)',
      md: 'var(--shadow-md)',
      lg: 'var(--shadow-lg)',
    },

    backgroundImage: {
      'gradient-main': 'var(--gradient-main)',
      'gradient-main-reverse': 'var(--gradient-main-reverse)',
    },
  },
};

export default theme;
