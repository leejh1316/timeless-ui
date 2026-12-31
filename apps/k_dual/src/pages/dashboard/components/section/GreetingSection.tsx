interface GreetingSectionProps {
  userName: string;
  /** 0이면 진행 중인 주차가 없다는 뜻이라 주차 문구를 빼요. */
  currentWeek: number;
}
const GreetingSection = ({ currentWeek, userName }: GreetingSectionProps) => {
  return (
    <div className="animate-rise pt-4 md:pt-8">
      <h1 className="text-headline-4 font-semibold break-keep text-text-main">
        {userName}님,
        <br />
        {currentWeek > 0 ? (
          <>
            <span className="text-text-brand">{currentWeek}주차</span> 학습을 이어가 볼까요?
          </>
        ) : (
          "오늘도 반가워요"
        )}
      </h1>
    </div>
  );
};

export default GreetingSection;
