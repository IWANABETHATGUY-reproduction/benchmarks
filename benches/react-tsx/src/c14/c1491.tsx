import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4474 } from '../c44/c4474';
import { Component4475 } from '../c44/c4475';
import { Component4476 } from '../c44/c4476';

interface Item1491<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1491 { Compact, Expanded, Hidden }

export interface Component1491Props extends BaseProps {
  label?: string;
  initialMode?: Mode1491;
  children?: ReactNode;
}

function computeItems1491(seed: number, size: number): Item1491[] {
  const items: Item1491[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 267) % 997 });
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

export function Component1491({ id, depth, className, onSelect, label = 'Component 1491', initialMode = Mode1491.Compact }: Component1491Props) {
  const [mode, setMode] = useState<Mode1491>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1491(267, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1491.Compact ? Mode1491.Expanded : Mode1491.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1491.Hidden) return null;

  return (
    <section className={classNames('component-1491', className, mode === Mode1491.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1491.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4474 id={id + '-4474'} depth={depth + 1} onSelect={onSelect} />
        <Component4475 id={id + '-4475'} depth={depth + 1} onSelect={onSelect} />
        <Component4476 id={id + '-4476'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
