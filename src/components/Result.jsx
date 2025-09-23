import { useMemo } from 'react'
import { calculateInvestmentResults, formatter } from '../util/investment'

export default function Result({ inputObj }) {
  const datas = useMemo(() => calculateInvestmentResults(inputObj), [inputObj])
  const initialInvestment =
    datas[0].valueEndOfYear - datas[0].interest - datas[0].annualInvestment

  return (
    <section>
      <table id="result">
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Investment Value</th>
            <th scope="col">Interest (Year)</th>
            <th scope="col">Total Interest</th>
            <th scope="col">Invest Capital</th>
          </tr>
        </thead>
        <tbody>
          {datas.map((data, i) => {
            const totalInterest =
              data.valueEndOfYear -
              data.annualInvestment * data.year -
              initialInvestment
            const totalAmountInvested = data.valueEndOfYear - totalInterest

            return (
              <tr key={i + data.year}>
                <td>{data.year}</td>
                <td>{formatter.format(data.valueEndOfYear)}</td>
                <td>{formatter.format(data.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(totalAmountInvested)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
