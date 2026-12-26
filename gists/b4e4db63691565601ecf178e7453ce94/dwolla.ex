defmodule MyApp.Client.Dwolla do
  alias MyApp.{Client, Service}
  @service Service.new(:dwolla)
  @headers %{
    "Accept" => "application/vnd.dwolla.v1.hal+json",
    "Content-Type" => "application/json"
  }
  
  @doc """
  Creates a Customer. Returns status_code of `201` if successful.
  """
  def create_customer(opts, service \\ @service, headers \\ @headers, adapter \\ HTTPoison) do
    Client.post("customers", opts, service, add_auth_header(headers), adapter)
  end
end