type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditEventPage({ params }: PageProps) {
  const { id } = await params;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">이벤트 수정</h1>
      <p className="text-gray-600">이벤트 ID: {id}</p>
      <p className="text-gray-600">Phase 2에서 이벤트 수정 폼 구현 예정</p>
    </div>
  );
}
