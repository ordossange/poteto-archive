defmodule MyApp.Service do
  alias MyApp.Service
  defstruct url: nil, auth: %{}

  def new, do: %Service{}
  def new(:dwolla) do
    %Service{
      url: Application.get_env(:my_app, :dwolla)[:url],
      auth: %{
        client_id: Application.get_env(:my_app, :dwolla)[:client_id],
        client_secret: Application.get_env(:my_app, :dwolla)[:client_secret]
      }
    }
  end
end
