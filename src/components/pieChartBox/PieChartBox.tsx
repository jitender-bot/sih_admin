import "./pieChartBox.scss"
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

type ChartDataItem = {
  name: string;
  value: number;
  color: string;
};

type Props = {
  title: string;
  chartData: ChartDataItem[];
};

const PieChartBox = (props: Props) => {
  return (
    <div className="pieChartBox">
      <h1>{props.title}</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height={300}>
          <PieChart>
            <Tooltip
            contentStyle={{background:"white", borderRadius:"5px"}}
            
            />
            <Pie
              data={props.chartData}
              innerRadius={"70%"}
              outerRadius={"90%"}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
            >
              {props.chartData.map((element) => (
                <Cell
                  key={element.name}
                  fill={element.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="options">
        {props.chartData.map(item=>(
          <div className="option" key={item.name}>
            <div className="title">
              <div className="dot" style={{backgroundColor:item.color}}/>
                <span>{item.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChartBox;
