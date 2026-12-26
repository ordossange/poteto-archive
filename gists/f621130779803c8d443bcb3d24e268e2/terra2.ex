# terraformers/foo.ex
defmodule MyApp.Terraformers.Foo do
  use Plug.Router

  plug :match
  plug :dispatch
  
  get "/v1/hello-world", do: send_resp(conn, 200, "Hello world")
  get _, do: send_resp(conn, 200, "Handle all GETs")
  
  options _, do: send_resp(conn, 200, "Handle all OPTIONs")
  delete  _, do: send_resp(conn, 200, "Handle all DELETEs")
  patch   _, do: send_resp(conn, 200, "Handle all PATCHs")
  post    _, do: send_resp(conn, 200, "Handle all POSTs")
  put     _, do: send_resp(conn, 200, "Handle all PUTs")
  
  match "/weird/api", via: :eat, do: send_resp(conn, 200, "eat it")
end