import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4894 } from '../c48/c4894';
import { Component4895 } from '../c48/c4895';
import { Component4896 } from '../c48/c4896';

interface Item1631<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1631 { Compact, Expanded, Hidden }

export interface Component1631Props extends BaseProps {
  label?: string;
  initialMode?: Mode1631;
  children?: ReactNode;
}

function computeItems1631(seed: number, size: number): Item1631[] {
  const items: Item1631[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 646) % 997 });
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

export function Component1631({ id, depth, className, onSelect, label = 'Component 1631', initialMode = Mode1631.Compact }: Component1631Props) {
  const [mode, setMode] = useState<Mode1631>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1631(646, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1631.Compact ? Mode1631.Expanded : Mode1631.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1631.Hidden) return null;

  return (
    <section className={classNames('component-1631', className, mode === Mode1631.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1631.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4894 id={id + '-4894'} depth={depth + 1} onSelect={onSelect} />
        <Component4895 id={id + '-4895'} depth={depth + 1} onSelect={onSelect} />
        <Component4896 id={id + '-4896'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
