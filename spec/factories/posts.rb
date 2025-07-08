FactoryBot.define do
  factory :post do
    title { Faker::Book.title }
    published { Faker::Boolean.boolean }
    body { Faker::Lorem.sentence(word_count: 10) }
  end
end
