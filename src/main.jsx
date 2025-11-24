import React from 'react'
import ReactDOM from 'react-dom/client'
import Posts, {loader as postLoader} from './routes/Posts'
import './index.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import RootLayout from './routes/RootLayout'
import NewPost, {newPost as newPostCreate} from './routes/NewPost'
import PostDetails, {postInfo} from './routes/PostDetails'

const router = createBrowserRouter([
  { path: '/',
    element: <RootLayout />,
    children: [
        { path: '/',
          element: <Posts />,
          loader: postLoader,
          children: [
            { path: 'create-post',
              element: <NewPost />,
              action: newPostCreate
            },
            { path: ':postId',
              element: <PostDetails />,
              loader: postInfo
            }
          ]
        },
    ]
  },
])
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
