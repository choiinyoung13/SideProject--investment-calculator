// 이 함수는 객체를 인수로 받습니다
// 객체는 다음 속성들을 포함해야 합니다
// - initialInvestment: 초기 투자 금액
// - annualInvestment: 매년 투자하는 금액
// - expectedReturn: 예상 (연간) 수익률
// - duration: 투자 기간 (시간 프레임)
export function calculateInvestmentResults({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const annualData = []
  let investmentValue = initialInvestment

  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = investmentValue * (expectedReturn / 100)
    investmentValue += interestEarnedInYear + annualInvestment
    annualData.push({
      year: i + 1, // 연도 식별자
      interest: interestEarnedInYear, // 이 연도에 얻은 이자 금액
      valueEndOfYear: investmentValue, // 연말 투자 가치
      annualInvestment: annualInvestment, // 이 연도에 추가된 투자
    })
  }

  return annualData
}

// 브라우저에서 제공하는 Intl API를 사용하여 포맷터 객체를 준비합니다
// 이 객체는 숫자를 통화로 포맷하는 데 사용할 수 있는 "format()" 메서드를 제공합니다
// 사용 예시: formatter.format(1000) => "$1,000" 출력
export const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})
