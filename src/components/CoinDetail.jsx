import { useEffect, useState } from "react"
import { useParams } from "react-router"
const API_KEY = import.meta.env.VITE_APP_API_KEY
import "./CoinDetail.css"
const CoinDetail = () => {
    const { symbol } = useParams();
    const [fullDetails, setFullDetails] = useState(null)

    useEffect(() => {
        const getCoinDetail = async () => {
            const details = await fetch(
                `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${symbol}&tsyms=USD&api_key=${API_KEY}`
            )
            const description = await fetch(
                `https://min-api.cryptocompare.com/data/all/coinlist?fsym=${symbol}&api_key=${API_KEY}`
            )

            const detailsJson = await details.json()
            const descripJson = await description.json()
            console.log("Text Data:", descripJson.Data[symbol])
            console.log("Numbers Data:", detailsJson.DISPLAY[symbol])
            setFullDetails({
                numbers: detailsJson.DISPLAY,
                textData: descripJson.Data
            })
        }

        getCoinDetail().catch(console.error)
    }, [symbol]);


    return (
        <div className="coin-detail">
            <div className="coin-header">
                <h1>{fullDetails?.textData[symbol].FullName}</h1>
                <img
                    className="images"
                    src={`https://www.cryptocompare.com${fullDetails?.numbers[symbol].USD.IMAGEURL}`}
                    alt={`Small icon for ${symbol} crypto coin`}
                />
            </div>

            <div className="coin-description">
                {fullDetails?.textData[symbol].Description}
            </div>

            <div className="coin-algorithm">
                This coin was built with the algorithm {fullDetails?.textData[symbol].Algorithm}
            </div>
            <table>
                <tbody>
                    <tr>
                        <th>Launch Date </th>
                        <td>{fullDetails?.textData[symbol].AssetLaunchDate || "N/A"}</td>
                    </tr>
                    <tr>
                        <th>Website </th>
                        <td><a href={fullDetails?.textData[symbol].Url} target="_blank" rel="noopener noreferrer">{fullDetails?.textData[symbol].Url}</a></td>
                    </tr>
                    <tr>
                        <th>Whitepaper </th>
                        <td><a href={fullDetails?.textData[symbol].WhitePaper} target="_blank" rel="noopener noreferrer">{fullDetails?.textData[symbol].WhitePaper}</a></td>
                    </tr>
                    <tr>
                        <th>Monetary Symbol </th>
                        <td>{fullDetails?.textData[symbol].Symbol}</td>
                    </tr>
                    <tr>
                        <th>Market </th>
                        <td>{fullDetails?.numbers[symbol].USD.MARKET}</td>
                    </tr>
                    <tr>
                        <th>Last Transaction </th>
                        <td>{fullDetails?.numbers[symbol].USD.LASTUPDATE}</td>
                    </tr>
                    <tr>
                        <th>Last Transaction Value</th>
                        <td>{fullDetails?.numbers[symbol].USD.PRICE}</td>
                    </tr>
                    <tr>
                        <th>Volume </th>
                        <td>{fullDetails?.numbers[symbol].USD.VOLUME24HOURTO}</td>
                    </tr>
                    <tr>
                        <th>Today's Open Price </th>
                        <td>{fullDetails?.numbers[symbol].USD.OPENDAY}</td>
                    </tr>
                    <tr>
                        <th>Highest Price during the Day </th>
                        <td>{fullDetails?.numbers[symbol].USD.HIGHDAY}</td>
                    </tr>
                    <tr>
                        <th>Lowest Price during the Day </th>
                        <td>{fullDetails?.numbers[symbol].USD.LOWDAY}</td>
                    </tr>
                    <tr>
                        <th>Change from Previous Day </th>
                        <td>{fullDetails?.numbers[symbol].USD.CHANGEPCT24HOUR}</td>
                    </tr>
                    <tr>
                        <th>Market Cap </th>
                        <td>{fullDetails?.numbers[symbol].USD.MKTCAP}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )

}

export default CoinDetail;