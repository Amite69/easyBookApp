const MENU_ITEMS = [
  { id: 'home', label: 'Home', icon: 'Home' },
  {
    id: 'sell',
    label: 'Sell',
    icon: 'Star',
    expandable: true,
    children: [
      { id: 'products', label: 'Products', icon: 'Package' },
      { id: 'experiences', label: 'Experiences', icon: 'Target' },
      { id: 'services', label: 'Services', icon: 'CheckCircle' },
      { id: 'bookings', label: 'Bookings', icon: 'Calendar' },
      { id: 'memberships', label: 'Memberships', icon: 'User' },
      { id: 'bundles', label: 'Bundles', icon: 'Layers' },
      { id: 'custom-offers', label: 'Custom offers', icon: 'FileText' }
    ]
  },
  { id: 'customers', label: 'Customers', icon: 'Users', expandable: true },
  { id: 'payouts', label: 'Payouts', icon: 'CreditCard', expandable: true },
  { id: 'analytics', label: 'Analytics', icon: 'Clock' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
  { id: 'sign-out', label: 'Sign out', icon: 'LogOut' }
];

export { MENU_ITEMS };
