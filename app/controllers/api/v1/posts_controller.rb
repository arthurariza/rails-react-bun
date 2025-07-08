class Api::V1::PostsController < ApplicationController
  def index
    @posts = Post.order(created_at: :desc)

    # render json: { message: "Error Message" }, status: :unprocessable_entity
    render json: @posts
  end

  def show
    @post = Post.find(params[:id])

    render json: @post
  end

  def create
    @post = Post.new(post_params)

    if @post.save
      render json: @post
    else
      render json: @post.errors, status: :unprocessable_entity
    end
  end
end
