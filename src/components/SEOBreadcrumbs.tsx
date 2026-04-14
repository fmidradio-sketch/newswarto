import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '@/components/ui/breadcrumb';

interface SEOBreadcrumbsProps {
  items: { label: string; href?: string }[];
}

export const SEOBreadcrumbs: React.FC<SEOBreadcrumbsProps> = ({ items }) => {
  return (
    <Breadcrumb className="mb-8">
      <BreadcrumbList className="flex-wrap">
        <BreadcrumbItem>
          <BreadcrumbLink 
            render={<Link to="/" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors" />}
          >
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbSeparator className="text-gray-300" />
            <BreadcrumbItem>
              {item.href ? (
                <BreadcrumbLink 
                  render={<Link to={item.href} className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors" />}
                >
                  {item.label}
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="text-[10px] font-black uppercase tracking-widest text-red-600 truncate max-w-[200px] md:max-w-none">{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
