import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component601 } from '../c6/c601';
import { Component602 } from '../c6/c602';
import { Component603 } from '../c6/c603';

interface Item200<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode200 { Compact, Expanded, Hidden }

export interface Component200Props extends BaseProps {
  label?: string;
  initialMode?: Mode200;
  children?: ReactNode;
}

function computeItems200(seed: number, size: number): Item200[] {
  const items: Item200[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 860) % 997 });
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

export function Component200({ id, depth, className, onSelect, label = 'Component 200', initialMode = Mode200.Compact }: Component200Props) {
  const [mode, setMode] = useState<Mode200>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems200(860, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode200.Compact ? Mode200.Expanded : Mode200.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode200.Hidden) return null;

  return (
    <section className={classNames('component-200', className, mode === Mode200.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode200.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component601 id={id + '-601'} depth={depth + 1} onSelect={onSelect} />
        <Component602 id={id + '-602'} depth={depth + 1} onSelect={onSelect} />
        <Component603 id={id + '-603'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
