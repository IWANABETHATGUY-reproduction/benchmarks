import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2935 } from '../c29/c2935';
import { Component2936 } from '../c29/c2936';
import { Component2937 } from '../c29/c2937';

interface Item978<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode978 { Compact, Expanded, Hidden }

export interface Component978Props extends BaseProps {
  label?: string;
  initialMode?: Mode978;
  children?: ReactNode;
}

function computeItems978(seed: number, size: number): Item978[] {
  const items: Item978[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 669) % 997 });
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

export function Component978({ id, depth, className, onSelect, label = 'Component 978', initialMode = Mode978.Compact }: Component978Props) {
  const [mode, setMode] = useState<Mode978>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems978(669, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode978.Compact ? Mode978.Expanded : Mode978.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode978.Hidden) return null;

  return (
    <section className={classNames('component-978', className, mode === Mode978.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode978.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2935 id={id + '-2935'} depth={depth + 1} onSelect={onSelect} />
        <Component2936 id={id + '-2936'} depth={depth + 1} onSelect={onSelect} />
        <Component2937 id={id + '-2937'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
