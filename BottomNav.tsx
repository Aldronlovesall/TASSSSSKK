import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import {
  House,
  PlusCircle,
  Tag,
  Gear,
  UserCircle,
} from '@phosphor-icons/react';

export const BottomNav: React.FC = () => {
  const { profile } = useAuth();
  const role = profile?.role;
  const isStaff = role === 'staff' || role === 'admin';
  const isSeller = role === 'seller';

  const navItems = isStaff
    ? [
        { label: 'Deals', to: '/', icon: House },
        { label: 'Staff', to: '/staff', icon: Gear },
        { label: 'New Deal', to: '/deals/new', icon: PlusCircle },
        { label: 'Profile', to: '/profile', icon: UserCircle },
      ]
    : isSeller
      ? [
          { label: 'Deals', to: '/', icon: House },
          { label: 'Sell', to: '/listings/new', icon: Tag },
          { label: 'New Deal', to: '/deals/new', icon: PlusCircle },
          { label: 'Profile', to: '/profile', icon: UserCircle },
        ]
      : [
          { label: 'Deals', to: '/', icon: House },
          { label: 'New Deal', to: '/deals/new', icon: PlusCircle },
          { label: 'Profile', to: '/profile', icon: UserCircle },
        ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="app-nav md:hidden fixed bottom-3 left-3 right-3 z-30 rounded-3xl max-w-md mx-auto"
    >
      <div
        className={`grid h-16 max-w-md mx-auto ${
          navItems.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center min-h-[44px] gap-0.5 text-xs font-medium transition-colors focus-ring ${
                  isActive
                    ? 'font-semibold'
                    : ''
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`p-1 rounded-md transition-all ${
                      isActive ? 'bg-green text-ink shadow-sm' : ''
                    }`}
                  >
                    <Icon size={20} weight={isActive ? 'bold' : 'regular'} />
                  </span>
                  <span className="leading-none text-[11px]">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
