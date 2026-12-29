import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase environment variables are not configured');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Arjun Mehta — Fashion &amp; Editorial Photographer</title>
    <meta
      name="description"
      content="Arjun Mehta is a fashion, editorial and portrait photographer crafting cinematic visual stories. Selected work, projects and commissions."
    />
    <meta name="author" content="Arjun Mehta" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Arjun Mehta — Fashion &amp; Editorial Photographer" />
    <meta
      property="og:description"
      content="Fashion, editorial and portrait photography. Cinematic visual stories told with restraint and light."
    />
    <meta
      property="og:image"
      content="https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&w=1200"
    />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://images.pexels.com" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;1,6..96,400&family=Inter:wght@300;400;500&display=swap"
      rel="stylesheet"
    />
    <meta property="og:image" content="https://bolt.new/static/og_default.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="https://bolt.new/static/og_default.png">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
