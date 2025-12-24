interface ICard {
  id: number,
  paragraph: string,
  details: string
}


export const Card = ({id, paragraph, details}: ICard) => {
    return (
    <div>
        <h1>Card {id}</h1>
        <p>{paragraph}</p>
        <h2>{details}</h2>
    </div>)
}