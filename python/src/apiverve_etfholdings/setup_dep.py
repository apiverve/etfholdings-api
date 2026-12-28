from setuptools import setup, find_packages

setup(
    name='apiverve_etfholdings',
    version='1.2.9',
    packages=find_packages(),
    include_package_data=True,
    install_requires=[
        'requests',
        'setuptools'
    ],
    description='ETF Holdings returns the portfolio an exchange-traded fund reported to the SEC on Form N-PORT: net assets, every position with its value, weight, CUSIP, ISIN, quantity and asset type, plus asset and country allocation and top-10 concentration. Look up by ETF ticker, SEC series id or CIK; unit investment trust ETFs such as SPY are covered.',
    author='APIVerve',
    author_email='hello@apiverve.com',
    url='https://apiverve.com/marketplace/etfholdings?utm_source=pypi&utm_medium=referral&utm_content=homepage',
    classifiers=[
        'Programming Language :: Python :: 3',
        'Operating System :: OS Independent',
    ],
    python_requires='>=3.6',
)
