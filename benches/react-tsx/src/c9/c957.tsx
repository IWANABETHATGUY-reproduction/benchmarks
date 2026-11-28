import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2872 } from '../c28/c2872';
import { Component2873 } from '../c28/c2873';
import { Component2874 } from '../c28/c2874';

interface Item957<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode957 { Compact, Expanded, Hidden }

export interface Component957Props extends BaseProps {
  label?: string;
  initialMode?: Mode957;
  children?: ReactNode;
}

function computeItems957(seed: number, size: number): Item957[] {
  const items: Item957[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 112) % 997 });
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

export function Component957({ id, depth, className, onSelect, label = 'Component 957', initialMode = Mode957.Compact }: Component957Props) {
  const [mode, setMode] = useState<Mode957>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems957(112, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode957.Compact ? Mode957.Expanded : Mode957.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode957.Hidden) return null;

  return (
    <section className={classNames('component-957', className, mode === Mode957.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode957.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2872 id={id + '-2872'} depth={depth + 1} onSelect={onSelect} />
        <Component2873 id={id + '-2873'} depth={depth + 1} onSelect={onSelect} />
        <Component2874 id={id + '-2874'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
