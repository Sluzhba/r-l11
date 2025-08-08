import React from 'react';

interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  responsive?: {
    sm?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
    md?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
    lg?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  };
}

const Grid: React.FC<GridProps> = ({
  children,
  cols = 1,
  gap = 'md',
  className = '',
  responsive
}) => {
  const baseClasses = 'grid';

  const colsClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
    12: 'grid-cols-12'
  };

  const gapClasses = {
    none: 'gap-0',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8'
  };

  const responsiveClasses = responsive ? [
    responsive.sm ? `sm:grid-cols-${responsive.sm}` : '',
    responsive.md ? `md:grid-cols-${responsive.md}` : '',
    responsive.lg ? `lg:grid-cols-${responsive.lg}` : ''
  ].filter(Boolean).join(' ') : '';

  const gridClasses = `${baseClasses} ${colsClasses[cols]} ${gapClasses[gap]} ${responsiveClasses} ${className}`;

  return (
    <div className={gridClasses}>
      {children}
    </div>
  );
};

// GridItem component for specific grid positioning
interface GridItemProps {
  children: React.ReactNode;
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  rowSpan?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export const GridItem: React.FC<GridItemProps> = ({
  children,
  colSpan,
  rowSpan,
  className = ''
}) => {
  const colSpanClasses = colSpan ? {
    1: 'col-span-1',
    2: 'col-span-2',
    3: 'col-span-3',
    4: 'col-span-4',
    5: 'col-span-5',
    6: 'col-span-6',
    12: 'col-span-12'
  }[colSpan] : '';

  const rowSpanClasses = rowSpan ? {
    1: 'row-span-1',
    2: 'row-span-2',
    3: 'row-span-3',
    4: 'row-span-4',
    5: 'row-span-5',
    6: 'row-span-6'
  }[rowSpan] : '';

  const itemClasses = `${colSpanClasses} ${rowSpanClasses} ${className}`;

  return (
    <div className={itemClasses}>
      {children}
    </div>
  );
};

export default Grid;
