import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4525 } from '../c45/c4525';
import { Component4526 } from '../c45/c4526';
import { Component4527 } from '../c45/c4527';

interface Item1508<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1508 { Compact, Expanded, Hidden }

export interface Component1508Props extends BaseProps {
  label?: string;
  initialMode?: Mode1508;
  children?: ReactNode;
}

function computeItems1508(seed: number, size: number): Item1508[] {
  const items: Item1508[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 317) % 997 });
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

export function Component1508({ id, depth, className, onSelect, label = 'Component 1508', initialMode = Mode1508.Compact }: Component1508Props) {
  const [mode, setMode] = useState<Mode1508>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1508(317, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1508.Compact ? Mode1508.Expanded : Mode1508.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1508.Hidden) return null;

  return (
    <section className={classNames('component-1508', className, mode === Mode1508.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1508.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4525 id={id + '-4525'} depth={depth + 1} onSelect={onSelect} />
        <Component4526 id={id + '-4526'} depth={depth + 1} onSelect={onSelect} />
        <Component4527 id={id + '-4527'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
