import { Helmet, HelmetProvider } from "react-helmet-async";
import Header from "@/components/Header";
import { TReactNode } from "@/types/htmlType";

const AppProvider = ({
  children,
  title,
  description,
  usingTitle
}: {
  children: TReactNode;
  title: string;
  description?: string;
  usingTitle: boolean;
}) => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        {description && <meta name="description" content={description} />}
      </Helmet>

      <Header title={title} />

      <div className="flex flex-col gap-4">
        {usingTitle && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {description && <p className="text-gray-600">{description}</p>}
          </div>
        )}
        <div>{children}</div>
      </div>
    </HelmetProvider>
  );
};

export default AppProvider;
