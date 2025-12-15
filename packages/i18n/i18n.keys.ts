export type TranslationKeys = {
  /**
   * Keys related to the main application header (App Shell Header)
   */
  header: {
    title: string;
    subtitle: string;
  };
  
  /**
   * Keys for the permanent Sidebar navigation menu
   */
  sidebar: {
    dashboard: string;
    products: string;
    purchase_orders: string;
    shipments: string;
    reports: string;
    settings: string;
    logout: string;
  };
  
  /**
   * Keys for status indicators or chips (like the 'Cash Drawer Open' pill)
   */
  status: {
    cash_drawer_open: string;
  };
  
  /**
   * Keys for language selection and labels
   */
  language: {
    label: string;
  };
  
  /**
   * Resource-specific labels for Materials
   */
  materials?: {
    materials?: string;
    titles?: {
      list?: string;
    };
  };
};
