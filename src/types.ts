export type SceneData = {
  headlines: {
    main: string;
    label: string;
    final: string;
  };
  statistics: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
  eligibility: string[];
  warning: {
    title: string;
    subtitle: string;
  };
  simulator: {
    title: string;
    originalDebt: string;
    estimatedDiscount: string;
    installment: string;
    status: string;
    panelTitle: string;
    labels: {
      originalDebt: string;
      estimatedDiscount: string;
      installment: string;
    };
  };
  sources: {
    text: string;
    links: string[];
  };
  colors: Record<string, string>;
  copy: Record<string, string>;
};
