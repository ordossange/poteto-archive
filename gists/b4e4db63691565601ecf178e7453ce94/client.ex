defmodule MyApp.Client do
  @moduledoc """
  Generic client wrapper for an API service. Pass in an adapter like HTTPoison.
  """
  alias MyApp.Service # API credentials struct

  def build_url(path, %Service{url: url, auth: %{}}), do: append(url, "/") <> path
  def build_url(path, queries, service) do
    query_params = URI.encode_query(queries)
    build_url(path, service) <> "?" <> query_params
  end

  def get(path, queries, service, headers, adapter) do
    path
    |> build_url(queries, service)
    |> adapter.get(headers)
    |> deserialize()
  end
  def get(path, service, headers, adapter) do
    path
    |> build_url(service)
    |> adapter.get(headers)
    |> deserialize()
  end

  def delete(path, queries, service, headers, adapter) do
    path
    |> build_url(add_auth(queries, service), service)
    |> adapter.delete(headers)
    |> deserialize()
  end
  def delete(path, service, headers, adapter) do
    path
    |> build_url(service)
    |> adapter.delete(headers)
    |> deserialize()
  end

  def patch(path, body, service, headers, adapter) do
    path
    |> build_url(service)
    |> adapter.patch(serialize(body, service), headers)
    |> deserialize()
  end

  def post(path, body, service, headers, adapter) do
    path
    |> build_url(service)
    |> adapter.post(serialize(body, service), headers)
    |> deserialize()
  end

  def serialize(body, service) do
    body
    |> add_auth(service)
    |> Poison.encode!()
  end

  def add_auth(body, %Service{url: _url, auth: auth}), do: Map.merge(auth, body)

  def deserialize({:ok, %{status_code: 201, body: nil}}), do: {:ok, %{status_code: 201, body: nil}}
  def deserialize({:ok, %{status_code: 201, body: body, headers: headers}}) do
    extract_location_header(headers)
    |> case do
      %{"value" => value} -> {:ok, %{status_code: 201, body: %{location: value}}}
      nil -> {:ok, %{status_code: 201, body: Poison.decode!(body)}}
    end
  end
  def deserialize({:ok, %{status_code: status_code, body: body}}) do
    body
    |> Poison.decode()
    |> case do
      {:ok, body} -> {:ok, %{status_code: status_code, body: body}}
      _ -> :error
    end
  end

  defp append("", _character), do: ""
  defp append(string, character) do
    string
    |> String.last()
    |> case do
      _last = ^character -> string
      _ -> string <> character
    end
  end

  defp extract_location_header(headers) do
    Enum.find(headers, nil, fn {k, _v} -> k === "Location" end)
    |> case do
      {"Location", value} -> Regex.named_captures(~r/.*\/(?<value>.*?)$/, value)
      _ -> nil
    end
  end
end
