import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4060 } from '../c40/c4060';
import { Component4061 } from '../c40/c4061';
import { Component4062 } from '../c40/c4062';

interface Item1353<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1353 { Compact, Expanded, Hidden }

export interface Component1353Props extends BaseProps {
  label?: string;
  initialMode?: Mode1353;
  children?: ReactNode;
}

function computeItems1353(seed: number, size: number): Item1353[] {
  const items: Item1353[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 954) % 997 });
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

export function Component1353({ id, depth, className, onSelect, label = 'Component 1353', initialMode = Mode1353.Compact }: Component1353Props) {
  const [mode, setMode] = useState<Mode1353>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1353(954, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1353.Compact ? Mode1353.Expanded : Mode1353.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1353.Hidden) return null;

  return (
    <section className={classNames('component-1353', className, mode === Mode1353.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1353.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4060 id={id + '-4060'} depth={depth + 1} onSelect={onSelect} />
        <Component4061 id={id + '-4061'} depth={depth + 1} onSelect={onSelect} />
        <Component4062 id={id + '-4062'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
