import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { MENU_ITEMS } from '../../constants/menu.js';

const Sidebar = ({ onItemClick }) => {
  // Expandable Sections State
  // Tracks which menu sections are currently expanded/collapsed
  // Each key corresponds to a section ID with expandable property
  const [expandedSections, setExpandedSections] = useState({
    sell: true,        // Sell section starts expanded
    customers: false,  // Customers section starts collapsed
    payouts: false     // Payouts section starts collapsed
  });

  /**
   * Toggle Section Expansion
   * 
   * Toggles the expanded/collapsed state of a collapsible menu section.
   * Uses spread operator to preserve other sections' states while updating target.
   * 
   * @param {string} section - ID of the section to toggle
   */
  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section]
    });
  };

  /**
   * Render Dynamic Icon
   * 
   * Dynamically renders Lucide React icons based on icon name string.
   * Falls back to displaying the icon name if component not found.
   * 
   * @param {string} iconName - Name of Lucide icon (e.g., "Home", "Settings")
   * @param {boolean} [isChild=false] - Whether icon is for a child/nested item
   * @returns {React.Element} Icon component or fallback span
   */
  const renderIcon = (iconName, isChild = false) => {
    const IconComponent = LucideIcons[iconName];
    // Child items use smaller icons for visual hierarchy
    const sizeClass = isChild ? 'w-4 h-4' : 'w-5 h-5';
    return IconComponent ? (
      <IconComponent className={sizeClass} strokeWidth={1.5} />
    ) : (
      // Fallback if icon name doesn't match any Lucide icon
      <span>{iconName}</span>
    );
  };

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 h-screen flex flex-col overflow-hidden">
      {/* Sidebar Header */}
      {/* Contains logo and store selector */}
      <div className="p-3 lg:p-4 border-gray-200">
        {/* Application Logo */}
        {/* Responsive sizing: smaller on mobile, larger on desktop */}
        <div className="w-1/2 lg:w-full h-10 lg:h-12 mb-2 lg:mb-4">
          <img 
            src="/easylog.png" 
            alt="Easy Logo" 
            className="object-contain"
          />
        </div>
        
        {/* Store Selector */}
        {/* Displays current store context with avatar and name */}
        <div className="flex items-center gap-2 p-2 lg:p-2.5 bg-white border rounded-xl border-gray-200 cursor-pointer transition-all hover:border-gray-300">
          {/* Store Avatar Placeholder */}
          <img className="w-7 lg:w-8 h-7 lg:h-8 bg-gray-300 rounded-full shrink-0" src="/dune.png" alt="Dune Avatar" />
          
          {/* Store Information */}
          {/* Hidden on very small screens to save space */}
          <div className="flex-1 min-w-0 hidden sm:block">
            <div className="text-xs lg:text-sm font-medium text-gray-900 truncate">
              The Dune Preserve
            </div>
            {/* View store link only shown on larger screens */}
            <div className="text-xs text-gray-500 hidden lg:block">
              View store
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      {/* Scrollable container for menu items */}
      <nav className="flex-1 overflow-y-auto px-2 lg:px-3 py-3">
        {MENU_ITEMS.map((item) => (
          <div 
            key={item.id} 
            className={
              // Settings item has visual separator at top
              item.id === 'settings' ? 'border-t border-gray-200 mt-2 pt-2' : ''
            }
          >
            {/* Menu Item Button */}
            {/* Handles both expandable sections and direct navigation items */}
            <button
              onClick={() => item.expandable ? toggleSection(item.id) : onItemClick(item.id)}
              className={`w-full flex items-center justify-between rounded-4xl px-4 py-3 text-sm cursor-pointer transition-colors ${
                // Active state styling
                item.active 
                  ? 'bg-blue-100 text-blue-600 font-medium' 
                  : 'text-gray-700 hover:bg-blue-100 hover:text-blue-600'
              }`}
              aria-expanded={item.expandable ? expandedSections[item.id] : undefined}
              aria-label={item.label}
            >
              {/* Item Label and Icon */}
              <div className="flex items-center gap-3">
                <div className="shrink-0">{renderIcon(item.icon)}</div>
                <span className="font-medium">{item.label}</span>
              </div>
              
              {/* Expansion Indicator */}
              {/* Chevron shown only for expandable sections, rotates when expanded */}
              {item.expandable && (
                <LucideIcons.ChevronRight 
                  className={`w-4 h-4 transition-transform shrink-0 ${
                    expandedSections[item.id] ? 'rotate-90' : ''
                  }`} 
                />
              )}
            </button>
            
            {/* Child Items Container */}
            {/* Rendered only when section is expandable, expanded, and has children */}
            {item.expandable && expandedSections[item.id] && item.children && (
              <div className="bg-gray-50">
                {item.children.map((child) => (
                  <button
                    key={child.id}
                    onClick={() => onItemClick(child.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 pl-12 rounded-4xl text-sm cursor-pointer transition-colors ${
                      // Child item active state styling
                      child.active 
                        ? 'bg-blue-100 text-blue-600 font-medium' 
                        : 'text-gray-600 hover:bg-blue-100 hover:text-blue-600'
                    }`}
                    aria-label={child.label}
                  >
                    {/* Child Icon (smaller size) */}
                    <div className="shrink-0">{renderIcon(child.icon, true)}</div>
                    <span>{child.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;