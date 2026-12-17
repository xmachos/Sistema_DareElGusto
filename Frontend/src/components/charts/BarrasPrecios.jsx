import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'

const BarrasPrecios = ({ datos }) => {
    return (
        <BarChart
            style={{ width: '100%', maxWidth: '800px', maxHeight: '350px', aspectRatio: 1.6 }}
            responsive
            data={datos}>
            <CartesianGrid strokeDasharray='3 3' />
            <XAxis dataKey='nombre' />
            <YAxis width='auto' />
            <Tooltip />
            <Bar dataKey='precio' name='Precio (Bs)' fill='#f59e0b' radius={[6, 6, 0, 0]} />
        </BarChart>
    )
}

export default BarrasPrecios
