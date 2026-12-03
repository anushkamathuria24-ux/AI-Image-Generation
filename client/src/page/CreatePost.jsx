
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { preview } from '../assets';
import { getRandomPrompt } from '../utils';
import { FormField, Loader } from '../components';

const CreatePost = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    prompt: '',
    photo: '',
  });

  const [generatingImg, setGeneratingImg] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSurpriseMe = () => {
    const randomPrompt = getRandomPrompt(form.prompt);
    setForm({ ...form, prompt: randomPrompt });
  };

  const generateImage = async () => {
    if (!form.prompt.trim()) {
      alert('Please enter an image description first.');
      return;
    }

    try {
      setGeneratingImg(true);

      const response = await fetch(
        'https://dalle-arbb.onrender.com/api/v1/dalle',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: form.prompt,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Image generation failed. Please try again.');
      }

      const data = await response.json();

      if (!data.photo) {
        throw new Error('No image received from the server.');
      }

      setForm((prev) => ({
        ...prev,
        photo: `data:image/jpeg;base64,${data.photo}`,
      }));

    } catch (err) {
      alert(err.message);
    } finally {
      setGeneratingImg(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert('Please enter your name.');
      return;
    }

    if (!form.prompt.trim() || !form.photo) {
      alert('Please generate an image before sharing.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        'https://dalle-arbb.onrender.com/api/v1/post',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error('Unable to share your image. Please try again.');
      }

      await response.json();

      alert('Your creation has been shared successfully!');
      navigate('/');

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Heading */}
      <div className="mb-10">
        <span className="text-purple-600 font-bold text-sm tracking-widest uppercase">
          Bring Your Ideas to Life
        </span>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#222328] mt-3">
          Create Something
          <span className="text-purple-600"> Amazing.</span>
        </h1>

        <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">
          Describe your imagination and let Anushka AI transform
          your words into beautiful digital artwork.
        </p>
      </div>

      {/* Main Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-purple-100 shadow-sm rounded-3xl p-5 sm:p-9 max-w-5xl"
      >

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side - Form */}
          <div className="flex flex-col gap-6">

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Your Creation Details
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Tell us what you want to create.
              </p>
            </div>

            <FormField
              labelName="Your Name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              handleChange={handleChange}
            />

            <div>
              <FormField
                labelName="Image Description"
                type="text"
                name="prompt"
                placeholder="A beautiful dream house surrounded by purple flowers..."
                value={form.prompt}
                handleChange={handleChange}
                isSurpriseMe
                handleSurpriseMe={handleSurpriseMe}
              />

              <p className="text-xs text-gray-400 mt-2">
                Be descriptive to get more creative results.
              </p>
            </div>

            <button
              type="button"
              onClick={generateImage}
              disabled={generatingImg || loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-700 to-purple-500 text-white font-bold shadow-md hover:shadow-lg hover:opacity-90 transition-all disabled:opacity-50"
            >
              {generatingImg ? 'Generating Your Image...' : 'Generate Image'}
            </button>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-purple-800 font-medium">
                Tip: Describe the lighting, colors, background and
                artistic style to make your image more detailed.
              </p>
            </div>

          </div>

          {/* Right Side - Preview */}
          <div>

            <h2 className="text-xl font-bold text-gray-800">
              Image Preview
            </h2>

            <p className="text-gray-400 text-sm mt-1 mb-4">
              Your generated artwork will appear here.
            </p>

            <div className="relative w-full min-h-[320px] sm:min-h-[400px] bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-dashed border-purple-200 rounded-2xl flex justify-center items-center overflow-hidden">

              {form.photo ? (
                <img
                  src={form.photo}
                  alt={form.prompt}
                  className="w-full h-full min-h-[320px] object-contain p-3"
                />
              ) : (
                <div className="text-center p-8">

                  <img
                    src={preview}
                    alt="Image preview"
                    className="w-40 h-40 object-contain mx-auto opacity-50"
                  />

                  <p className="text-gray-500 font-semibold mt-4">
                    Your image will appear here
                  </p>

                  <p className="text-gray-400 text-sm mt-2">
                    Start by entering your creative prompt.
                  </p>

                </div>
              )}

              {generatingImg && (
                <div className="absolute inset-0 bg-black/60 flex justify-center items-center rounded-2xl">
                  <div className="text-center">
                    <Loader />
                    <p className="text-white font-semibold mt-4">
                      Creating your imagination...
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Share Section */}
        <div className="border-t border-gray-100 mt-10 pt-7">

          <h3 className="text-lg font-bold text-gray-800">
            Share Your Creation
          </h3>

          <p className="text-sm text-gray-500 mt-2 mb-5">
            Happy with your image? Share it with the Anushka AI
            community and inspire other creators.
          </p>

          <button
            type="submit"
            disabled={loading || generatingImg}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#21183F] text-white font-bold hover:bg-purple-700 transition-all disabled:opacity-50"
          >
            {loading ? 'Sharing Your Creation...' : 'Share with Community'}
          </button>

        </div>

      </form>

      {/* Footer */}
      <footer className="text-center mt-16 border-t border-gray-200 pt-8 pb-5">

        <h3 className="text-xl font-extrabold text-purple-700">
          Anushka AI
        </h3>

        <p className="text-gray-500 text-sm mt-2">
          Where imagination meets artificial intelligence.
        </p>

        <p className="text-gray-400 text-xs mt-4">
          Developed by Anushka Mathuria
        </p>

      </footer>

    </section>
  );
};

export default CreatePost;

