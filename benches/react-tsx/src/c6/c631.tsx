import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1894 } from '../c18/c1894';
import { Component1895 } from '../c18/c1895';
import { Component1896 } from '../c18/c1896';

interface Item631<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode631 { Compact, Expanded, Hidden }

export interface Component631Props extends BaseProps {
  label?: string;
  initialMode?: Mode631;
  children?: ReactNode;
}

function computeItems631(seed: number, size: number): Item631[] {
  const items: Item631[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 524) % 997 });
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

export function Component631({ id, depth, className, onSelect, label = 'Component 631', initialMode = Mode631.Compact }: Component631Props) {
  const [mode, setMode] = useState<Mode631>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems631(524, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode631.Compact ? Mode631.Expanded : Mode631.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode631.Hidden) return null;

  return (
    <section className={classNames('component-631', className, mode === Mode631.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode631.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1894 id={id + '-1894'} depth={depth + 1} onSelect={onSelect} />
        <Component1895 id={id + '-1895'} depth={depth + 1} onSelect={onSelect} />
        <Component1896 id={id + '-1896'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
