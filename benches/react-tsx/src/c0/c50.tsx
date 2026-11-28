import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component151 } from '../c1/c151';
import { Component152 } from '../c1/c152';
import { Component153 } from '../c1/c153';

interface Item50<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode50 { Compact, Expanded, Hidden }

export interface Component50Props extends BaseProps {
  label?: string;
  initialMode?: Mode50;
  children?: ReactNode;
}

function computeItems50(seed: number, size: number): Item50[] {
  const items: Item50[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 238) % 997 });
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

export function Component50({ id, depth, className, onSelect, label = 'Component 50', initialMode = Mode50.Compact }: Component50Props) {
  const [mode, setMode] = useState<Mode50>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems50(238, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode50.Compact ? Mode50.Expanded : Mode50.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode50.Hidden) return null;

  return (
    <section className={classNames('component-50', className, mode === Mode50.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode50.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component151 id={id + '-151'} depth={depth + 1} onSelect={onSelect} />
        <Component152 id={id + '-152'} depth={depth + 1} onSelect={onSelect} />
        <Component153 id={id + '-153'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
