type PageProps = {
  params: Promise<{ code: string }>;
};

export default async function InvitePage({ params }: PageProps) {
  const { code } = await params;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">초대 링크 참여</h1>
      <p className="text-gray-600">초대 코드: {code}</p>
      <p className="text-gray-600">Phase 3에서 초대 링크 참여 로직 구현 예정</p>
    </div>
  );
}
