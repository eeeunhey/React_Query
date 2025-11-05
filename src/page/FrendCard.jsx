

const FrendCard = ({item}) => {

  return (
    <div>
      <div>
        <p>{item?.id}</p>
        <p>{item?.name}</p>
        <p>{item?.username}</p>
        <p>{item?.org}</p>
      </div>
    </div>
  )
}

export default FrendCard
