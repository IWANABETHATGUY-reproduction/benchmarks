import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1354 } from '../c13/c1354';
import { Component1355 } from '../c13/c1355';
import { Component1356 } from '../c13/c1356';

interface Item451<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode451 { Compact, Expanded, Hidden }

export interface Component451Props extends BaseProps {
  label?: string;
  initialMode?: Mode451;
  children?: ReactNode;
}

function computeItems451(seed: number, size: number): Item451[] {
  const items: Item451[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 322) % 997 });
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

export function Component451({ id, depth, className, onSelect, label = 'Component 451', initialMode = Mode451.Compact }: Component451Props) {
  const [mode, setMode] = useState<Mode451>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems451(322, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode451.Compact ? Mode451.Expanded : Mode451.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode451.Hidden) return null;

  return (
    <section className={classNames('component-451', className, mode === Mode451.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode451.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1354 id={id + '-1354'} depth={depth + 1} onSelect={onSelect} />
        <Component1355 id={id + '-1355'} depth={depth + 1} onSelect={onSelect} />
        <Component1356 id={id + '-1356'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
