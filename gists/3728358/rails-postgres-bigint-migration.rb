# working with big integers over 4 bytes
# see http://www.postgresql.org/docs/9.2/interactive/datatype-numeric.html#DATATYPE-NUMERIC-TABLE

class CreateModel < ActiveRecord::Migration
  def change
    create_table :model do |t|
      t.column :xxx,  :bigint

      t.timestamps
    end
  end
end
