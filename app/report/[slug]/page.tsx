interface ReportPageProps {
  params: {
    slug: string;
  };
}
export default function ReportPage({ params }: ReportPageProps) {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Report: {params.slug}</h1>
      <p>This is a placeholder for the report page. Detailed research for '{params.slug}' will be displayed.</p>
    </div>
  );
}