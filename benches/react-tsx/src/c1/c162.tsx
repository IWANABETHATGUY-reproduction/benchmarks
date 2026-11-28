import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component487 } from '../c4/c487';
import { Component488 } from '../c4/c488';
import { Component489 } from '../c4/c489';

interface Item162<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode162 { Compact, Expanded, Hidden }

export interface Component162Props extends BaseProps {
  label?: string;
  initialMode?: Mode162;
  children?: ReactNode;
}

function computeItems162(seed: number, size: number): Item162[] {
  const items: Item162[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 631) % 997 });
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

export function Component162({ id, depth, className, onSelect, label = 'Component 162', initialMode = Mode162.Compact }: Component162Props) {
  const [mode, setMode] = useState<Mode162>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems162(631, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode162.Compact ? Mode162.Expanded : Mode162.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode162.Hidden) return null;

  return (
    <section className={classNames('component-162', className, mode === Mode162.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode162.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component487 id={id + '-487'} depth={depth + 1} onSelect={onSelect} />
        <Component488 id={id + '-488'} depth={depth + 1} onSelect={onSelect} />
        <Component489 id={id + '-489'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
