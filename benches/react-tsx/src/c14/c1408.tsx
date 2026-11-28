import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4225 } from '../c42/c4225';
import { Component4226 } from '../c42/c4226';
import { Component4227 } from '../c42/c4227';

interface Item1408<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1408 { Compact, Expanded, Hidden }

export interface Component1408Props extends BaseProps {
  label?: string;
  initialMode?: Mode1408;
  children?: ReactNode;
}

function computeItems1408(seed: number, size: number): Item1408[] {
  const items: Item1408[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 612) % 997 });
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

export function Component1408({ id, depth, className, onSelect, label = 'Component 1408', initialMode = Mode1408.Compact }: Component1408Props) {
  const [mode, setMode] = useState<Mode1408>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1408(612, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1408.Compact ? Mode1408.Expanded : Mode1408.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1408.Hidden) return null;

  return (
    <section className={classNames('component-1408', className, mode === Mode1408.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1408.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4225 id={id + '-4225'} depth={depth + 1} onSelect={onSelect} />
        <Component4226 id={id + '-4226'} depth={depth + 1} onSelect={onSelect} />
        <Component4227 id={id + '-4227'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
