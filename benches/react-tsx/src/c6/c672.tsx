import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2017 } from '../c20/c2017';
import { Component2018 } from '../c20/c2018';
import { Component2019 } from '../c20/c2019';

interface Item672<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode672 { Compact, Expanded, Hidden }

export interface Component672Props extends BaseProps {
  label?: string;
  initialMode?: Mode672;
  children?: ReactNode;
}

function computeItems672(seed: number, size: number): Item672[] {
  const items: Item672[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 556) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component672({ id, depth, className, onSelect, label = 'Component 672', initialMode = Mode672.Compact }: Component672Props) {
  const [mode, setMode] = useState<Mode672>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems672(556, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode672.Compact ? Mode672.Expanded : Mode672.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode672.Hidden) return null;

  return (
    <section className={classNames('component-672', className, mode === Mode672.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode672.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2017 id={id + '-2017'} depth={depth + 1} onSelect={onSelect} />
        <Component2018 id={id + '-2018'} depth={depth + 1} onSelect={onSelect} />
        <Component2019 id={id + '-2019'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
