import React from 'react'
import FriendsList from './FriendsList'
import axios from 'axios'

const ReactQueryPage = () => {
  //useQuery 라는 훅을 가져오자 매개변수 n개를 오브젝트 객체로 받는다
  // API 호출 시 각각 호출하는 서버에 대해 이름을 부여해서 구별할 수 있다
  // 이름을 기준으로 데이터를 가져오거나 보낼 수도 있다
  // 각 호출에 대해 이름을 부여할 때 구분하기 쉽게 유니크해야 한다
  // 모든 포스트를 가져올거니깐 포스트라는 이름을 부여한다
  // queryFn: 호출하고 싶은 api 정보를 넣어준다 

  
  const fetchPost=() => {
    return axios.get('https://jsonplaceholder.typicode.com/users')
  }

  useQuery({
    queryKey:['posts'],
    queryFn: () => {
      return axios.get
    }
  })

  return (
    <div>
     ReactQuery

    </div>

  )
}

export default ReactQueryPage
