interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
}

const PageHeader = ({ title, subtitle, icon }: PageHeaderProps) => {
  return (
    <div className="text-center mb-8 animate-fade-up">
      {icon && (
        <div className="text-4xl mb-3">{icon}</div>
      )}
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
        {title}
      </h1>
      {subtitle && (
        <p className="text-muted-foreground max-w-md mx-auto">
          {subtitle}
        </p>
      )}
      <div className="glow-divider mt-6 max-w-xs mx-auto" />
    </div>
  );
};

export default PageHeader;
